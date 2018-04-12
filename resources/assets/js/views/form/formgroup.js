/**
* Class FormGroupView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormGroupView = Backbone.View.extend({
        tagName: 'section',
        templateGroup: _.template( ( $('#add-item-group-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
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
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {

            var attributes = this.model.toJSON();
			// attributes['group'] = this.model.get('codigo_grupo_pregunta_encuesta');
			// attributes['group'] = this.model.get('codigo_grupo_pregunta_encuesta');

			this.$el.html( this.templateGroup(attributes) );
            // this.$('.add-actions-container').html( this.templateActions() );

			return this;
        },

        addOne: function (group) {
            // console.log('group: ', group);
            // var view = new app.FormGroupView({
			// 	model: group,
            //     parameters: {
            //         group: group.get('codigo_grupo_pregunta_encuesta')
            //     }
			// });
            //
			// this.$wrapperGroups.append( view.render().el );
        },

        onAddGroups: function () {
            // this.$wrapperGroups.html('');
            // this.collection.forEach( this.addOne, this );
        },
    });

})(jQuery, this, this.document);
