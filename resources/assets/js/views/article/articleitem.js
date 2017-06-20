/**
* Class ArticleItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleItemView = Backbone.View.extend({
        template: _.template( ($('#content-list-tpl').html() || '') ),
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
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        /**
        * reference to views
        */
        referenceViews: function () {

        },

        /**
		* Render view comment by model
		* @param Object articleModel Model instance
		*/
		addOne: function (articleModel) {

		   var view = new app.ArticleListView({
				model: articleModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

		},

		/**
		* Render all view Marketplace of the collection
		*/
		addAll: function () {
			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		}
    });

})(jQuery, this, this.document);
