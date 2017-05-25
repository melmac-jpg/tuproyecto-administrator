/**
* Class ArticleView extend of Backbone Collection
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ArticleView = Backbone.PageableCollection.extend({
        url: function() {
            return window.Misc.urlFull( Route.route('contenido.index') );
        },
        model: app.ArticleModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);
