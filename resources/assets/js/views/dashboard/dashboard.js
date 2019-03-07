/**
* Class DashboardView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DashboardView = Backbone.View.extend({
        el: '#dashboard-content',
        // template: _.template( ($('#dashboard-list-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$rowContent = this.$('.tp_row-content');
            this.$wrapDashboard = this.$('#dashboard-list');

            // Events Listeners
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.model, 'request', this.loadSpinner);
			this.listenTo( this.model, 'sync', this.responseServer);
        },

        render: function () {
            // Initialize Attributes
            var _this = this,
                attributes = this.model.toJSON();

            $.each(attributes, function(key, value){
                var view = new app.EchartsView({
                    parameters: {
                        data: {
                            title: !_.isUndefined(value['name']) ? value['name'] : key,
                            elementId: key,
                            type: value.type,
                            values: value['data'],
                            colors: value['colors']
                        }
                    }
                });
                // view.render();
                // _this.$el.append( view.render() );
                _this.$wrapDashboard.append( view.render().el );
                view.referenceChartsViews();
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$rowContent );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$rowContent,
				'direct': false
			});
		}
    });

})(jQuery, this, this.document);
